import { BASE_URL } from '../utils/constant';
import { getToken } from '../utils/helper';


const ApiCall = async (endPoint: string, Method: string, params: any, headers: any) => {
  headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...((await getToken()) && { Authorization: await getToken() }),
    ...headers,
  };
  console.log("=====================API Call=======================");
  console.log(`APICALL ==>>>`, `${BASE_URL + endPoint}`, {
    method: Method,
    headers: headers,
    ...(params && { body: JSON.stringify(params, null, 2) }),
  });
  console.log("======================================================");
  return fetch(`${BASE_URL + endPoint}`, {
    method: Method,
    headers: headers,
    ...(params && { body: params }),
  }).then(async (response: any) => {
    return [await response.json(), response.status];
  });
};

export const API = {
  login: (params: any) => ApiCall('/auth/login', 'POST', params, {}),
  getUsers: () => ApiCall('/users', 'GET', null, {}),
  getMe: () => ApiCall('/user/me', 'GET', null, {}),
};