import { useLocation, Link } from 'react-router-dom';

function UserDetail() {
  const location = useLocation();
  const user = location.state?.user;
  
  if (!user) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>用户不存在</h1>
        <Link to="/">返回首页</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>← 返回首页</Link>
      
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <img 
          src={user.picture.large} 
          alt={`${user.name.first} ${user.name.last}`}
          style={{ borderRadius: '50%', width: '150px', height: '150px' }}
        />
        <h1>{user.name.first} {user.name.last}</h1>
        <p><strong>邮箱：</strong> {user.email}</p>
        <p><strong>电话：</strong> {user.phone}</p>
        <p><strong>国家：</strong> {user.location.country}</p>
        <p><strong>城市：</strong> {user.location.city}</p>
        <p><strong>年龄：</strong> {user.dob.age}岁</p>
      </div>
    </div>
  );
}

export default UserDetail;