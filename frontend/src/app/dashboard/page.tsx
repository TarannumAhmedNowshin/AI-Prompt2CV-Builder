'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { API_URL } from '@/lib/config';

interface CV {
  id: number;
  title: string;
  template: string;
  full_name: string;
  created_at: string;
  updated_at: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [cvs, setCvs] = useState<CV[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCVs();
  }, []);

  const fetchCVs = async () => {
    try {
      const token = localStorage.getItem('access_token');
      
      if (!token) {
        toast.error('Please login to view your CVs');
        return;
      }

      const response = await fetch(`${API_URL}/api/cv/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch CVs');
      }

      const data = await response.json();
      setCvs(data);
    } catch (error) {
      console.error('Error fetching CVs:', error);
      toast.error('Failed to load CVs');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateNew = () => {
    router.push('/cv/new');
  };

  const handleEdit = (id: number) => {
    router.push(`/cv/${id}`);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this CV?')) {
      return;
    }

    try {
      const token = localStorage.getItem('access_token');
      
      const response = await fetch(`${API_URL}/api/cv/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete CV');
      }

      setCvs(cvs.filter(cv => cv.id !== id));
      toast.success('CV deleted successfully');
    } catch (error) {
      console.error('Error deleting CV:', error);
      toast.error('Failed to delete CV');
    }
  };

  return (
    <ProtectedRoute>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-line pb-6">
          <div>
            <h1 className="font-serif text-4xl text-ink tracking-tight">
              Good to see you, {user?.username}.
            </h1>
            <p className="mt-2 text-ink-soft">
              {cvs.length > 0
                ? `You have ${cvs.length} ${cvs.length === 1 ? 'draft' : 'drafts'} in progress.`
                : 'Your résumé studio is ready when you are.'}
            </p>
          </div>
          <Button onClick={handleCreateNew}>
            <Plus className="h-4 w-4" />
            <span>New CV</span>
          </Button>
        </div>

        {/* CV List */}
        {isLoading ? (
          <div className="flex items-center gap-3 text-muted py-16 justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-ink border-t-transparent"></div>
            <span className="text-sm">Loading your CVs…</span>
          </div>
        ) : cvs.length === 0 ? (
          <div className="border border-line rounded-lg bg-surface py-20 px-6 text-center">
            <p className="font-serif text-2xl text-ink">Nothing on the desk yet.</p>
            <p className="mt-2 text-muted max-w-sm mx-auto">
              Start with a prompt describing your experience — the first draft takes about a minute.
            </p>
            <div className="mt-7">
              <Button onClick={handleCreateNew}>
                <Plus className="h-4 w-4" />
                <span>Create your first CV</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cvs.map((cv) => (
              <div
                key={cv.id}
                onClick={() => handleEdit(cv.id)}
                className="group bg-surface border border-line rounded-lg p-5 cursor-pointer transition-colors hover:border-ink/25"
              >
                <div className="flex items-start justify-between">
                  <span className="u-label">{cv.template}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(cv.id); }}
                    className="p-1.5 -mr-1.5 -mt-1 text-muted hover:text-accent-dark rounded-md transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    aria-label="Delete CV"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-4 font-serif text-xl text-ink leading-snug">{cv.title}</h3>
                {cv.full_name && <p className="mt-1 text-sm text-muted">{cv.full_name}</p>}

                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                  <span className="text-xs text-muted">
                    Updated {new Date(cv.updated_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span className="text-sm text-ink inline-flex items-center gap-1 group-hover:text-accent transition-colors">
                    Open
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
