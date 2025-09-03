import Swal from "sweetalert2";

export const Alert = () => {
  return Swal.fire({
    title: "هل أنت متأكد؟",
    text: "لن تتمكن من التراجع عن هذا!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: " نعم، احذفه  !",
    cancelButtonText: "إلغاء",
    customClass: {
      confirmButton: "my-confirm-button",
      cancelButton: "my-cancel-button",
      icon: "my-icon-size",
    },
  });
};
