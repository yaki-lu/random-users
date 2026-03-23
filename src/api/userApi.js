import axios from 'axios';//引入 axios 工具

export async function getUsers() {
    //去 API 网址拿数据，等数据回来
  const response = await axios.get('https://randomuser.me/api/?results=10');
  //把用户列表返回出去
  return response.data.results;
}

// 根据 ID 获取单个用户
export async function getUserById(userId) {
  // 获取更多用户（100个），确保能找到我们显示的那些
  const response = await axios.get('https://randomuser.me/api/?results=100');
  const allUsers = response.data.results;
  console.log('API 返回的第一个用户 ID:', allUsers[0]?.login.uuid);
  console.log('我们要找的 userId:', userId);
  // 找到 ID 匹配的那个用户
  const user = allUsers.find(user => user.login.uuid === userId);
  return user;
}