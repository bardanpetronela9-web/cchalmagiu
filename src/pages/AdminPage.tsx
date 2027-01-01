import { useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Archive,
  ArrowLeft,
  CheckCircle2,
  Inbox,
  Lock,
  LogOut,
  Mail,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Trash2,
} from 'lucide-react';
import type { PageRoute } from '../types';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  type MessageStatus,
  type StoredMessage,
} from '../lib/firebase';

interface AdminPageProps {
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

type AdminFilter = 'toate' | 'unread' | 'prayer' | 'contact' | 'archived';

function formatRoDate(value: StoredMessage['createdAt']): string {
  if (!value) return 'Acum';
  try {
    return value.toDate().toLocaleString('ro-RO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

function getSafeMailto(contact: string, subject: string): string | null {
  const trimmed = contact.trim();
  if (/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(trimmed)) {
    return `mailto:${encodeURIComponent(trimmed)}?subject=${encodeURIComponent(
      `Re: ${subject}`
    )}`;
  }
  return null;
}

function getSafeTel(contact: string): string | null {
  const digits = contact.replace(/[\s\-().]/g, '');
  if (/^\+?\d{9,15}$/.test(digits)) {
    return `tel:${digits}`;
  }
  return null;
}

export function AdminPage({
  onNavigate,
  isDark,
  onToggleTheme,
}: AdminPageProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [messages, setMessages] = useState<StoredMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [filter, setFilter] = useState<AdminFilter>('toate');
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const isAuthorizedAdmin =
    Boolean(user) &&
    user?.emailVerified === true &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  // Prevent search engine indexing while viewing the hidden admin route
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady || !isAuthorizedAdmin) {
      setMessages([]);
      setLoadingMessages(false);
      return;
    }

    setLoadingMessages(true);
    setLoadError('');
    const path = 'messages';
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: StoredMessage[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            type: data.type === 'contact' ? 'contact' : 'prayer',
            name: typeof data.name === 'string' ? data.name : '',
            contact: typeof data.contact === 'string' ? data.contact : '',
            subject: typeof data.subject === 'string' ? data.subject : '',
            message: typeof data.message === 'string' ? data.message : '',
            consent: Boolean(data.consent),
            status:
              data.status === 'read' || data.status === 'archived'
                ? data.status
                : 'unread',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });
        setMessages(items);
        setLoadingMessages(false);
      },
      (error) => {
        setLoadingMessages(false);
        setLoadError('Nu am putut încărca mesajele. Verifică conexiunea și permisiunile.');
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch {
          // Logged by handleFirestoreError; surfaced via loadError state
        }
      }
    );

    return unsubscribe;
  }, [authReady, isAuthorizedAdmin]);

  const handleGoogleLogin = async () => {
    setAuthError('');
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError(
        'Autentificarea cu Google a fost anulată sau nu s-a putut finaliza. Încearcă din nou.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    setAuthError('');
    try {
      await signOut(auth);
      setMessages([]);
    } catch {
      setAuthError('Nu am putut finaliza deconectarea.');
    }
  };

  const handleUpdateStatus = async (id: string, nextStatus: MessageStatus) => {
    setBusyId(id);
    const path = `messages/${id}`;
    try {
      await updateDoc(doc(db, 'messages', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      setLoadError('Nu am putut actualiza starea mesajului.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        // Logged above
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    const path = `messages/${id}`;
    try {
      await deleteDoc(doc(db, 'messages', id));
      setConfirmDeleteId(null);
    } catch (error) {
      setLoadError('Nu am putut șterge mesajul.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Logged above
      }
    } finally {
      setBusyId(null);
    }
  };

  const counts = useMemo(() => {
    return {
      total: messages.filter((m) => m.status !== 'archived').length,
      unread: messages.filter((m) => m.status === 'unread').length,
      prayer: messages.filter((m) => m.type === 'prayer' && m.status !== 'archived').length,
      contact: messages.filter((m) => m.type === 'contact' && m.status !== 'archived').length,
      archived: messages.filter((m) => m.status === 'archived').length,
    };
  }, [messages]);

  const filteredMessages = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return messages.filter((m) => {
      if (filter === 'toate' && m.status === 'archived') return false;
      if (filter === 'unread' && m.status !== 'unread') return false;
      if (filter === 'prayer' && (m.type !== 'prayer' || m.status === 'archived')) return false;
      if (filter === 'contact' && (m.type !== 'contact' || m.status === 'archived')) return false;
      if (filter === 'archived' && m.status !== 'archived') return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.contact.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        m.message.toLowerCase().includes(q)
      );
    });
  }, [messages, filter, searchTerm]);

  return (
    <div className="min-h-screen flex flex-col text-[var(--text-primary)]">
      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-30 bg-[var(--header-bg)] backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Înapoi la site</span>
            </button>
            <span className="text-[var(--border-subtle)]" aria-hidden="true">|</span>
            <span className="font-serif text-base font-semibold text-[var(--text-primary)]">
              Administrare
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Comută la modul zi' : 'Comută la modul noapte'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D6B87A]" aria-hidden="true" />
                  <span>Zi</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--text-primary)]" aria-hidden="true" />
                  <span>Noapte</span>
                </>
              )}
            </button>

            {user && (
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-card)] rounded-md transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Deconectare</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-12 lg:py-16">
        {!authReady ? (
          <div className="text-center py-20 text-sm text-[var(--text-muted)]">
            Se verifică sesiunea...
          </div>
        ) : !user ? (
          <div className="max-w-md mx-auto bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-8 sm:p-10 text-center space-y-6 animate-fade-in">
            <div className="w-12 h-12 rounded-md bg-[var(--surface-input)] border border-[var(--border-subtle)] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5 text-[var(--accent-gold-text)]" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                Acces administrare
              </h1>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Această zonă este privată și protejată prin autentificare
                Google. Doar administratorul autorizat poate citi mesajele
                primite.
              </p>
            </div>

            {authError && (
              <p className="text-xs text-[#8B2E2E] dark:text-[#F5A3A3] font-medium" role="alert">
                {authError}
              </p>
            )}

            <button
              type="button"
              disabled={signingIn}
              onClick={() => void handleGoogleLogin()}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
            >
              <span>{signingIn ? 'Se deschide autentificarea...' : 'Continuă cu Google'}</span>
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="max-w-md mx-auto bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md p-8 sm:p-10 text-center space-y-5 animate-fade-in">
            <h1 className="font-serif text-2xl font-semibold text-[var(--text-primary)]">
              Acces restricționat
            </h1>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Contul conectat nu are drept de administrare pentru această
              secțiune. Te rugăm să te deconectezi și să folosești contul Google
              autorizat.
            </p>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FAF8F3] bg-[var(--btn-navy-bg)] hover:bg-[var(--btn-navy-hover)] rounded-md transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Deconectează-te</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            {/* Heading & Stats */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold tracking-wider text-[var(--accent-gold-text)]">
                  Panou privat · {user.email}
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
                  Mesaje și cereri de rugăciune
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-5 text-sm tabular-nums">
                <div>
                  <span className="text-[var(--text-muted)]">Active: </span>
                  <strong className="text-[var(--text-primary)]">{counts.total}</strong>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Necitite: </span>
                  <strong className="text-[var(--accent-gold-text)]">{counts.unread}</strong>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Rugăciune: </span>
                  <strong className="text-[var(--text-primary)]">{counts.prayer}</strong>
                </div>
                <div>
                  <span className="text-[var(--text-muted)]">Contact: </span>
                  <strong className="text-[var(--text-primary)]">{counts.contact}</strong>
                </div>
              </div>
            </div>

            {/* Filter tabs & Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[var(--surface-band)] border border-[var(--border-subtle)] rounded-md">
                {(
                  [
                    { id: 'toate', label: `Toate (${counts.total})` },
                    { id: 'unread', label: `Necitite (${counts.unread})` },
                    { id: 'prayer', label: `Rugăciune (${counts.prayer})` },
                    { id: 'contact', label: `Contact (${counts.contact})` },
                    { id: 'archived', label: `Arhivate (${counts.archived})` },
                  ] as { id: AdminFilter; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap ${
                      filter === tab.id
                        ? 'bg-[var(--btn-navy-bg)] text-[#FAF8F3]'
                        : 'text-[var(--text-body)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Caută după nume, contact sau text..."
                  className="w-full pl-9 pr-3.5 py-2 text-sm bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-gold)] focus:outline-none"
                />
              </div>
            </div>

            {loadError && (
              <div className="p-4 text-sm text-[#8B2E2E] dark:text-[#F5A3A3] bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md" role="alert">
                {loadError}
              </div>
            )}

            {/* Message list */}
            {loadingMessages ? (
              <div className="py-16 text-center text-sm text-[var(--text-muted)]">
                Se încarcă mesajele...
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-md py-16 px-6 text-center space-y-2">
                <Inbox className="w-6 h-6 text-[var(--text-muted)] mx-auto" aria-hidden="true" />
                <p className="text-sm text-[var(--text-muted)]">
                  Nu există mesaje în această categorie momentan.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMessages.map((item) => {
                  const mailHref = getSafeMailto(item.contact, item.subject);
                  const telHref = getSafeTel(item.contact);
                  const isBusy = busyId === item.id;

                  return (
                    <article
                      key={item.id}
                      className={`bg-[var(--surface-card)] border rounded-md p-6 space-y-4 transition-colors ${
                        item.status === 'unread'
                          ? 'border-[var(--accent-gold)]'
                          : 'border-[var(--border-subtle)]'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                            <span className="font-semibold text-[var(--accent-gold-text)]">
                              {item.type === 'prayer' ? 'Cerere de rugăciune' : 'Mesaj de contact'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{formatRoDate(item.createdAt)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[var(--text-primary)]">
                              {item.status === 'unread'
                                ? 'Necitit'
                                : item.status === 'read'
                                  ? 'Citit'
                                  : 'Arhivat'}
                            </span>
                          </div>
                          <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                            {item.subject}
                          </h2>
                          <div className="text-xs text-[var(--text-muted)] flex flex-wrap items-center gap-2">
                            <span>
                              Expeditor:{' '}
                              <strong className="text-[var(--text-primary)] font-medium">
                                {item.name || 'Anonim'}
                              </strong>
                            </span>
                            {item.contact && (
                              <>
                                <span aria-hidden="true">·</span>
                                {mailHref ? (
                                  <a
                                    href={mailHref}
                                    className="underline underline-offset-2 text-[var(--text-primary)] hover:text-[var(--accent-gold-text)]"
                                  >
                                    {item.contact}
                                  </a>
                                ) : telHref ? (
                                  <a
                                    href={telHref}
                                    className="underline underline-offset-2 text-[var(--text-primary)] hover:text-[var(--accent-gold-text)] tabular-nums"
                                  >
                                    {item.contact}
                                  </a>
                                ) : (
                                  <span className="text-[var(--text-primary)]">{item.contact}</span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[var(--text-body)] leading-relaxed whitespace-pre-wrap border-t border-[var(--border-soft)] pt-4">
                        {item.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-soft)]">
                        {item.status === 'unread' ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUpdateStatus(item.id, 'read')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FAF8F3] bg-[var(--accent-forest)] hover:bg-[var(--accent-forest-hover)] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Marchează citit</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUpdateStatus(item.id, 'unread')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-input)] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Marchează necitit</span>
                          </button>
                        )}

                        {item.status !== 'archived' ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUpdateStatus(item.id, 'archived')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-input)] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                          >
                            <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Arhivează</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleUpdateStatus(item.id, 'read')}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-input)] disabled:opacity-60 rounded-md transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Restabilește</span>
                          </button>
                        )}

                        {mailHref && (
                          <a
                            href={mailHref}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--surface-input)] rounded-md transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Răspunde pe email</span>
                          </a>
                        )}

                        <div className="ml-auto flex items-center gap-2">
                          {confirmDeleteId === item.id ? (
                            <>
                              <span className="text-xs text-[var(--text-muted)]">Sigur ștergi?</span>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleDelete(item.id)}
                                className="px-3 py-1.5 text-xs font-medium text-white bg-[#8B2E2E] hover:bg-[#702323] rounded-md transition-colors cursor-pointer"
                              >
                                Confirmă
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                              >
                                Anulează
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#8B2E2E] dark:text-[#F5A3A3] hover:bg-[var(--surface-input)] rounded-md transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Șterge</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
