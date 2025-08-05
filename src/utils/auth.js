export const getAccessTokenLocalStorages = () => {
  return localStorage.getItem("access_token") || "";
};

export const saveAccessTokenLocalStorages = (access_token) => {
  return localStorage.setItem("access_token", access_token);
};

export const removeAccessTokenLocalStorages = () => {
  return localStorage.removeItem("access_token");
};

export const saveInforUserLocalStorages = (userInfo) => {
  return localStorage.setItem("userInfo", JSON.stringify(userInfo));
};
