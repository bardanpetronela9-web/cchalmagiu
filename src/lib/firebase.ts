import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  collection,
  doc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const ADMIN_EMAIL = 'bardan.robert1982@yahoo.com';

// Exact schema boundaries synchronized with firebase-blueprint.json & firestore.rules
export const MESSAGE_LIMITS = {
  nameMax: 120,
  contactMax: 160,
  subjectMax: 160,
  messageMax: 4000,
} as const;

export type MessageType = 'prayer' | 'contact';
export type MessageStatus = 'unread' | 'read' | 'archived';

export interface StoredMessage {
  id: string;
  type: MessageType;
  name: string;
  contact: string;
  subject: string;
  message: string;
  consent: boolean;
  status: MessageStatus;
  createdAt: Timestamp | null;
  updatedAt?: Timestamp | null;
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
export async function testConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes('the client is offline')
    ) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

function generateSafeId(): string {
  const randomPart =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  return `msg_${randomPart}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

export interface SubmitVisitorMessageInput {
  type: MessageType;
  name: string;
  contact: string;
  subject: string;
  message: string;
  consent: boolean;
}

export async function submitVisitorMessage(
  input: SubmitVisitorMessageInput
): Promise<string> {
  const cleanName = input.name.trim().slice(0, MESSAGE_LIMITS.nameMax);
  const cleanContact = input.contact.trim().slice(0, MESSAGE_LIMITS.contactMax);
  const fallbackSubject =
    input.type === 'prayer' ? 'Cerere de rugăciune' : 'Mesaj de contact';
  const cleanSubject = (input.subject.trim() || fallbackSubject).slice(
    0,
    MESSAGE_LIMITS.subjectMax
  );
  const cleanMessage = input.message.trim().slice(0, MESSAGE_LIMITS.messageMax);

  if (!cleanMessage) {
    throw new Error('Mesajul nu poate fi gol.');
  }
  if (input.type === 'contact' && !cleanName) {
    throw new Error('Numele este obligatoriu.');
  }
  if (!input.consent) {
    throw new Error('Acordul GDPR este obligatoriu.');
  }

  const messageId = generateSafeId();
  const path = `messages/${messageId}`;
  const docRef = doc(collection(db, 'messages'), messageId);

  try {
    await setDoc(docRef, {
      type: input.type,
      name: cleanName,
      contact: cleanContact,
      subject: cleanSubject,
      message: cleanMessage,
      consent: true,
      status: 'unread',
      createdAt: serverTimestamp(),
    });
    return messageId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Run startup connectivity verification
void testConnection();
