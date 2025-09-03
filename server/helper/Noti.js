const notifyStudentsAboutAssignment = async (
  assignment,
  courseId,
  studentIds
) => {
  const notifications = studentIds.map((studentId) => ({
    userId: studentId,
    type: "assignment",
    title: "📚 واجب جديد",
    message: `تم إضافة واجب جديد في مادة ${assignment.courseName}`,
    courseId: courseId,
  }));

  await Notification.insertMany(notifications);
};
