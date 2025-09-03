
import axios from 'axios'



export const PostData = async (URL, data) => {
  try {
    const created = await axios.post(URL, data, {
      headers: {
        "Content-Type": "application/json",
        
      },
 
      withCredentials: true,
    });

    return created;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const PostDatabyimage = async (URL, data) => {
  try {

    const params ={
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
    const upload = await axios.post(URL, data, params  );
  

    return upload;
  } catch (error) {
    console.log(error);
  }
};
export const PostDataAuth = async (URL, data) => {
  try {
    const created = await axios.post(URL, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      },
    });

    return created;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const GetData = async (URL,params) => {
  try {
    const params = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
        
      },
    };
    const created = await axios.get(URL, params);
    return created;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const EditData = async(url,dataEdited)=>{
  try {
    const edited = await axios.put(url, dataEdited);
    return edited
  } catch (error) {
    console.log(error)
  }
}

export const EditDataAuth = async (url, dataEdited) => {
  try {
    const token = localStorage.getItem("accesstoken"); // تأكد أن التوكن مخزن بنفس الاسم

    const edited = await axios.put(url, dataEdited, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return edited;
  } catch (error) {
    console.error("❌ EditDataAuth Error:", error);
    throw error; // لو حابب تعالج الخطأ في الكومبوننت
  }
};

export const Delete = async(url,params)=>{
  try {
    const params = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      },
    };
    
    const deleted = await axios.delete(url, params);
    return deleted
  } catch (error) {
    console.log(error)
  }
}

