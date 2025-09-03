import Reception from "../model/Receiption.js";
import bcrypt from "bcrypt";

export const createReception = async (req, res) => {
  try {
    const { Id, password, role, username } = req.body;
    const findbyid = await Reception.findOne({Id:Id})
    if(findbyid){
      return res.status(404).json({ message: "الموظف مسجل بالفعل" });
    }else{
      if (!Id || !password) {
        return res.status(404).json({ message: "جميع الحقول مطلوبة" });
      }
      const hashpassword = await bcrypt.hash(password, 10);
      const registerReception = new Reception({
        Id,
        password: hashpassword,
        role: role,
        username: username,
      });
      await registerReception.save();
      return res
        .status(200)
        .json({ message: "تم تسجيل الموظف بنجاح", data: registerReception });
    }
 
  } catch (error) {
    return res.status(500).json({ message: error });
  }
};

export const getallReceptions = async (req, res) => {
  try {
    const getallReceptions = await Reception.find({
      role: "موظف استقبال",
    }).select("-password");
    if (getallReceptions) {
      return res.status(200).json({ message: getallReceptions });
    } else {
      return res.status(404).json({ message: "sth rror" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error });
  }
};

export const UpdateReceptionDetails = async (req, res) => {
  try {
    const { username, Id, email, department, password } = req.body;
    const id = req.query.id;

    // التحقق من أن المستخدم هو موظف استقبال
    const reception = await Reception.findOne({
      _id: id,
      role: "موظف استقبال",
    });
    if (!reception) {
      return res
        .status(404)
        .json({ message: "لا يوجد بيانات لموظف الاستقبال" });
    }

    const payload = {
      username,
      Id,
      email,
      department,
    };

    if (password && password.trim() !== "") {
      const hashedPassword = await bcrypt.hash(password, 10);
      payload.password = hashedPassword;
    }

    await Reception.findByIdAndUpdate(id, payload);
    return res
      .status(200)
      .json({ message: "تم تحديث بيانات موظف الاستقبال بنجاح" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteReception = async (req, res) => {
  try {
    const id = req.query.id;
    const deletdDoctor = await Reception.findByIdAndDelete({
      _id: id,
      role: "موظف استقبال",
    });
    if (!deletdDoctor) {
      return res
        .status(404)
        .json({ message: "لا يوجد بيانات لموظف الاستقبال" });
    } else {
      return res
        .status(200)
        .json({ message: " تم حذف بيانات موظف الاستقبال بنجاح" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getoneReception = async (req, res) => {
  try {
    const id = req.query.id;
    const getalldoctor = await Reception.findOne({
      _id: id,
      role: "موظف استقبال",
    }).select("-password");
    if (getalldoctor) {
      return res.status(200).json({ message: getalldoctor });
    } else {
      return res.status(404).json({ message: "sth rror" });
    }
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: error });
  }
};
export const searchReceptionbyId = async (req, res) => {
  try {
    const IdReception = req.query.IdReception;
    if (!IdReception) {
      return res.status(404).json({ message: "لا يوجد بيانات للموظف" });
    }
    const findeByReceptionId = await Reception.findOne({ Id: IdReception });
    if (!findeByReceptionId) {
      return res.status(404).json({ message: "لا يوجد بيانات للموظف" });
    }
    return res.status(200).json({ message: findeByReceptionId });
  } catch (error) {
    console.log(error);
  }
};

