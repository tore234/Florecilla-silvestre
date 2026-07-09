import Swal from 'sweetalert2';

const base = {
  confirmButtonColor: '#B8781E',
  cancelButtonColor: '#6b7280',
  background: '#ffffff',
  color: '#1f2937',
  customClass: {
    popup:         'swal-popup',
    confirmButton: 'swal-btn-confirm',
    cancelButton:  'swal-btn-cancel',
    title:         'swal-title',
    htmlContainer: 'swal-html',
  },
};

/* Toast esquina inferior derecha */
const Toast = Swal.mixin({
  toast: true,
  position: 'bottom-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  background: '#ffffff',
  color: '#1f2937',
  customClass: { popup: 'swal-toast' },
  didOpen: (t) => {
    t.addEventListener('mouseenter', Swal.stopTimer);
    t.addEventListener('mouseleave', Swal.resumeTimer);
  },
});

export const alert = {
  /** Toast verde — operación exitosa */
  success: (title, text) =>
    Toast.fire({ icon: 'success', title, text, iconColor: '#5A7548' }),

  /** Toast rojo — error */
  error: (title, text) =>
    Toast.fire({ icon: 'error', title, text, iconColor: '#dc2626' }),

  /** Toast azul — información */
  info: (title, text) =>
    Toast.fire({ icon: 'info', title, text, iconColor: '#3b82f6' }),

  /** Confirmación de eliminación — devuelve true si el usuario confirma */
  confirmDelete: async (nombre) => {
    const result = await Swal.fire({
      ...base,
      icon: 'warning',
      iconColor: '#B8781E',
      title: '¿Eliminar producto?',
      html: `<p style="color:#6b7280;font-size:0.875rem">Se eliminará permanentemente <strong style="color:#1f2937">"${nombre}"</strong>.<br/>Esta acción no se puede deshacer.</p>`,
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText:  'Cancelar',
      reverseButtons: true,
      focusCancel: true,
    });
    return result.isConfirmed;
  },

  /** Confirmación genérica */
  confirm: async ({ title, html, confirmText = 'Confirmar', cancelText = 'Cancelar' }) => {
    const result = await Swal.fire({
      ...base,
      icon: 'question',
      iconColor: '#B8781E',
      title,
      html,
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText:  cancelText,
      reverseButtons: true,
    });
    return result.isConfirmed;
  },
};
