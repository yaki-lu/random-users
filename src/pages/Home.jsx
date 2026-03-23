import { useState, useEffect } from 'react';
import { getUsers } from '../api/userApi';
import styles from './Home.module.css';
import useDebounce from '../hooks/useDebounce';
import { Link } from 'react-router-dom';

export default function Home() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    //searchKeyword：存储用户输入的关键词
    const [searchKeyword, setSearchKeyword] = useState('');
    const debouncedKeyword = useDebounce(searchKeyword, 500);
    //✅API 调用获取数据
    useEffect(() => {
        getUsers()
            .then((data) => {
                setUsers(data);
            })
            .catch((err) => {
                console.log('出错了', err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className={styles.container}>加载中...</div>;
    }


    //✅ 搜索过滤

    // 过滤用户：根据搜索关键词筛选
    const filteredUsers = users.filter((user) => {
        // 把名和姓拼起来，转成小写
        const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
        // 把搜索词转成小写 
        const keyword = debouncedKeyword.toLowerCase();
        // 判断是否包含，返回 true 保留，false 丢掉f
        return fullName.includes(keyword);

    })

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>用户列表</h1>
            <input type="text"
                placeholder="输入姓名搜索..."
                className={styles.searchInput}
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}// 输入时更新状态
            />
            <p className={styles.count}>一共获取到 {filteredUsers.length} 个用户</p>

            <div className={styles.userGrid}>
                {filteredUsers.map((user) => (
                    <Link
                        //to 属性指定跳转地址，/user/ + 用户的唯一 ID
                        to={`/user/${user.login.uuid}`}
                        key={user.login.uuid} className={styles.userCard}
                        state={{ user }}  // 把用户数据一起传过去
                         >
                        <img
                            src={user.picture.medium}
                            alt={`${user.name.first} ${user.name.last}`}
                            className={styles.avatar}
                        />
                        <h3 className={styles.userName}>{user.name.first} {user.name.last}</h3>
                        <p className={styles.userInfo}>{user.location.country}</p>
                        <p className={styles.userEmail}>{user.email}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}








