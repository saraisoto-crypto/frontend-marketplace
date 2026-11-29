'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import type { ApiResponse, Category, Product } from '@/types/product';
import { API_URL } from '@/lib/config';
import { authFetch } from '@/lib/auth';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import ConfirmModal from '@/components/ui/ConfirmModal';
import AdminSkeleton from './AdminSkeleton';

interface FormState {
  nombre: string;
  precio: string;
  descripcion: string;
  categoryId: string;
  imageUrl: string;
}

const EMPTY_FORM: FormState = { nombre: '', precio: '', descripcion: '', categoryId: '', imageUrl: '' };

type FormErrors = Partial<Record<keyof FormState, string>>;

async function readJson<T>(res: Response): Promise<ApiResponse<T> | null> {
  return (await res.json().catch(() => null)) as ApiResponse<T> | null;
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [editingId, setEditingId] = useState<number | null>(null);
  const [toDelete, setToDelete] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const loadData = useCallback(async () => {
    try {
      const [pRes, cRes] = await Promise.all([
        authFetch(`${API_URL}/products`),
        authFetch(`${API_URL}/categories`),
      ]);
      const [pJson, cJson] = await Promise.all([
        readJson<Product[]>(pRes),
        readJson<Category[]>(cRes),
      ]);
      if (pJson?.success) setProducts(pJson.data);
      else toast.error(pJson?.message || 'No se pudieron cargar los productos');
      if (cJson?.success) setCategories(cJson.data);
    } catch {
      toast.error('No se pudo conectar con el servidor');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial desde la API
    loadData();
  }, [loadData]);

  const stats = useMemo(() => {
    const total = products.length;
    const avg = total ? products.reduce((s, p) => s + Number(p.precio || 0), 0) / total : 0;
    return { total, categories: categories.length, avg };
  }, [products, categories]);

  const categoryName = (p: Product) =>
    p.category?.nombre ?? categories.find((c) => c.id === p.categoryId)?.nombre;

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const validate = () => {
    const next: FormErrors = {};
    if (!form.nombre.trim()) next.nombre = 'El nombre es obligatorio';
    const precio = Number(form.precio);
    if (form.precio === '' || !Number.isFinite(precio) || precio <= 0)
      next.precio = 'Ingresa un precio mayor a 0';
    if (form.imageUrl && !/^https?:\/\/.+/i.test(form.imageUrl.trim()))
      next.imageUrl = 'Debe ser una URL http(s) válida';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    const isEdit = editingId !== null;
    try {
      const res = await authFetch(
        isEdit ? `${API_URL}/products/${editingId}` : `${API_URL}/products`,
        {
          method: isEdit ? 'PUT' : 'POST',
          body: JSON.stringify({
            nombre: form.nombre.trim(),
            precio: parseFloat(form.precio),
            descripcion: form.descripcion.trim() || undefined,
            categoryId: form.categoryId ? Number(form.categoryId) : undefined,
            imageUrl: form.imageUrl.trim() || undefined,
          }),
        },
      );
      const json = await readJson<Product>(res);
      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `Error ${res.status}`);
      }
      toast.success(isEdit ? 'Producto actualizado' : 'Producto creado');
      resetForm();
      await loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo guardar el producto');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (p: Product) => {
    setForm({
      nombre: p.nombre,
      precio: String(p.precio),
      descripcion: p.descripcion ?? '',
      categoryId: p.categoryId != null ? String(p.categoryId) : p.category ? String(p.category.id) : '',
      imageUrl: p.imageUrl ?? '',
    });
    setErrors({});
    setEditingId(p.id);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const closeDeleteModal = useCallback(() => setToDelete(null), []);

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      const res = await authFetch(`${API_URL}/products/${toDelete.id}`, { method: 'DELETE' });
      const json = await readJson<unknown>(res);
      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `Error ${res.status}`);
      }
      toast.success(`"${toDelete.nombre}" eliminado`);
      if (editingId === toDelete.id) resetForm();
      setToDelete(null);
      await loadData();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'No se pudo eliminar');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <AdminSkeleton />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      {/* Encabezado */}
      <header className="mb-10 animate-fade-up">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime">Panel de control</p>
        <h1 className="font-display text-5xl font-bold tracking-[-0.04em] text-white sm:text-6xl">
          Inventario
        </h1>
      </header>

      {/* Stats */}
      <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total de productos" value={String(stats.total)} accent="lime" />
        <StatCard label="Categorías" value={String(stats.categories)} accent="coral" />
        <StatCard label="Precio promedio" value={formatPrice(stats.avg)} accent="white" />
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Formulario */}
        <div ref={formRef} className="scroll-mt-24 lg:col-span-2">
          <div className="glass rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                {editingId ? 'Editar producto' : 'Nuevo producto'}
              </h2>
              {editingId && (
                <span className="rounded-full border border-coral/30 bg-coral/10 px-2.5 py-0.5 text-xs font-semibold text-coral">
                  #{editingId}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <Field label="Nombre" error={errors.nombre}>
                <input
                  className="field"
                  value={form.nombre}
                  onChange={set('nombre')}
                  aria-invalid={!!errors.nombre}
                  placeholder="Laptop Pro 14”"
                />
              </Field>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Precio (S/)" error={errors.precio}>
                  <input
                    className="field"
                    type="number"
                    step="0.01"
                    min="0"
                    inputMode="decimal"
                    value={form.precio}
                    onChange={set('precio')}
                    aria-invalid={!!errors.precio}
                    placeholder="1599.90"
                  />
                </Field>
                <Field label="Categoría">
                  <select className="field" value={form.categoryId} onChange={set('categoryId')}>
                    <option value="">Sin categoría</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Descripción">
                <textarea
                  className="field resize-none"
                  rows={3}
                  value={form.descripcion}
                  onChange={set('descripcion')}
                  placeholder="Describe el producto…"
                />
              </Field>

              <Field label="URL de imagen" error={errors.imageUrl}>
                <input
                  className="field"
                  type="url"
                  value={form.imageUrl}
                  onChange={set('imageUrl')}
                  aria-invalid={!!errors.imageUrl}
                  placeholder="https://…"
                />
              </Field>

              <div className="overflow-hidden rounded-2xl border border-dashed border-white/15">
                <ProductImage
                  src={form.imageUrl.trim() || undefined}
                  alt={form.nombre || 'Vista previa'}
                  className="aspect-video w-full"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="btn-lime h-12 flex-1">
                  {saving && (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
                  )}
                  {editingId ? 'Guardar cambios' : 'Crear producto'}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="btn-ghost h-12 px-5">
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Tabla */}
        <div className="lg:col-span-3">
          <div className="glass overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h2 className="font-display text-lg font-semibold text-white">Productos</h2>
              <span className="text-sm text-white/40">{products.length} en total</span>
            </div>

            {products.length === 0 ? (
              <p className="px-6 py-16 text-center text-white/50">
                Aún no hay productos. Crea el primero con el formulario.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-[0.15em] text-white/40">
                      <th className="px-6 py-3 font-medium">Producto</th>
                      <th className="px-4 py-3 font-medium">Categoría</th>
                      <th className="px-4 py-3 text-right font-medium">Precio</th>
                      <th className="px-6 py-3 text-right font-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {products.map((p) => (
                      <tr
                        key={p.id}
                        className={`transition-colors duration-300 hover:bg-white/[0.03] ${
                          editingId === p.id ? 'bg-lime/[0.04]' : ''
                        }`}
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <ProductImage
                              src={p.imageUrl}
                              alt={p.nombre}
                              className="h-12 w-12 shrink-0 rounded-xl border border-white/10"
                            />
                            <Link
                              href={`/products/${p.id}`}
                              className="font-medium text-white transition-colors hover:text-lime"
                            >
                              {p.nombre}
                            </Link>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {categoryName(p) ? (
                            <span className="rounded-full border border-coral/25 bg-coral/10 px-2.5 py-0.5 text-xs font-medium text-coral">
                              {categoryName(p)}
                            </span>
                          ) : (
                            <span className="text-white/30">—</span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-display font-semibold text-white">
                          {formatPrice(p.precio)}
                        </td>
                        <td className="px-6 py-3">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleEdit(p)}
                              className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 transition-all duration-300 hover:border-lime/50 hover:text-lime"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => setToDelete(p)}
                              className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-white/70 transition-all duration-300 hover:border-coral/50 hover:bg-coral/10 hover:text-coral"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={toDelete !== null}
        title="¿Eliminar producto?"
        description={
          <>
            Vas a eliminar <strong className="text-white">{toDelete?.nombre}</strong>. Esta acción no se
            puede deshacer.
          </>
        }
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent: 'lime' | 'coral' | 'white';
}) {
  const dot = { lime: 'bg-lime', coral: 'bg-coral', white: 'bg-white' }[accent];
  const glow = {
    lime: 'hover:shadow-[0_20px_50px_-20px_rgba(212,255,58,0.35)] hover:border-lime/30',
    coral: 'hover:shadow-[0_20px_50px_-20px_rgba(255,107,74,0.35)] hover:border-coral/30',
    white: 'hover:shadow-[0_20px_50px_-20px_rgba(255,255,255,0.2)] hover:border-white/25',
  }[accent];
  return (
    <div
      className={`glass animate-fade-up rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 ${glow}`}
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/45">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        {label}
      </div>
      <p className="mt-4 font-display text-4xl font-bold tracking-tight text-white">{value}</p>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-white/70">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-coral">{error}</span>}
    </label>
  );
}
