import axios from "axios";

export const PostData = async (URL, data) => {
  try {
    const created = await axios.post(URL, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return created;
  } catch (error) {
    console.log(error);
    throw error;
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

export const GetData = async (URL) => {
  try {
    const params ={
      headers:{
          Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      }
    }
    const created = await axios.get(URL,params);
    return created;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const EditData = async (url,dataedit) => {
  try {
    const edited = await axios.put(url, dataedit, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      },
      withCredentials: true,
    });
    return edited;
  } catch (error) {
    console.log(error);
  }
};

export const DeleteData = async(url)=>{
  try {
    const edited = await axios.delete(url, {
      headers:{
          Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
      }
    });
    return edited;
  } catch (error) {
    console.log(error);
  }
}


export const PostDatabyimage = async (URL, data) => {
  try {
    const params = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };
    const upload = await axios.post(URL, data, params);

    return upload;
  } catch (error) {
    console.log(error);
  }
};