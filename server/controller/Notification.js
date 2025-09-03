
import Notification from '../model/Notification.js'

export const getNotificationsByUser = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(400).json({ message: "userId مفقود في الرابط" });
    }

    const notifications = await Notification.find({ userId })
      .populate("courseId")
      .sort({ createdAt: -1 }) // الأحدث أولًا
      .limit(50); // حدد العدد إن أردت
    res.status(200).json({ notifications: notifications });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب الإشعارات" });
  }
};

export const getUnreadNotificationsCount = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: "يرجى تزويد userId" });
    }

    const count = await Notification.countDocuments({
      userId,
      isRead: false,
    });

    res.status(200).json({ count });
  } catch (error) {
    console.error("❌ خطأ في جلب عدد الإشعارات:", error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب عدد الإشعارات" });
  }
};


export const markAllAsRead = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "يرجى تزويد userId" });
    }

    await Notification.updateMany({ userId, isRead: false }, { isRead: true });

    res.status(200).json({ message: "✅ تم تعليم الإشعارات كمقروءة." });
  } catch (error) {
    console.error("❌ خطأ في تعليم الإشعارات:", error);
    res.status(500).json({ message: "حدث خطأ أثناء تعليم الإشعارات كمقروءة." });
  }
};