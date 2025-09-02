import axios from 'axios'

export const BaseUrl = 'https://note-sigma-black.vercel.app'

export async function LoginApi(data) {
  try {
    return await axios.post(`${BaseUrl}/api/v1/users/signIn`, data)
  } catch (error) {
    return error?.response?.data?.msg
  }
}

export async function RegisterApi(data) {
  try {
    return await axios.post(`${BaseUrl}/api/v1/users/signUp`, data)
  } catch (error) {
    return error?.response?.data?.msg
  }
}

export async function AddNotesApi(data) {
  try {
    return await axios.post(`${BaseUrl}/api/v1/notes`, data,{
      headers: {
        token: `3b8ny__${localStorage.getItem('token')}`
      }
    })
  } catch (error) {
    return error?.response?.data?.msg
  }
}

export async function GetNotesApi() {
  try {
    return await axios.get(`${BaseUrl}/api/v1/notes`,{
      headers: {
        token: `3b8ny__${localStorage.getItem('token')}`
      }
    })
  } catch (error) {
    return error?.response?.data?.msg
  }
}

export async function DeleteNotesApi(id) {
  try {
    return await axios.delete(`${BaseUrl}/api/v1/notes/${id}`,{
      headers: {
        token: `3b8ny__${localStorage.getItem('token')}`
      }
    })
  } catch (error) {
    return error?.response?.data?.msg
  }
}

export async function UpdateNotesApi(id, data) {
  try {
    return await axios.put(`${BaseUrl}/api/v1/notes/${id}`, data,{
      headers: {
        token: `3b8ny__${localStorage.getItem('token')}`
      }
    })
  } catch (error) {
    return error?.response?.data?.msg
  }
}