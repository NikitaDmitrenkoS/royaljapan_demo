"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
// import { useNavigate } from "react-router-dom";
const baseurl = process.env.REACT_APP_API_BASE_URL;

function UserList() {
  // const navigate = useNavigate()
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getData();
  }, []);

  const getData = () => {
    setLoading(true);
    setError(null);
    var userData = JSON.parse(localStorage.getItem("userData")) || null;
    if (userData) {
      var token = userData.token;
      let config = {
        method: "get",
        url: `${baseurl}/api/get-users`,
        headers: {
          Authorization: "Bearer " + token,
        },
      };
      axios(config)
        .then((response) => {
          console.log(response.data);
          setUsers(response.data.users || []);
          setLoading(false);
        })
        .catch((err) => {
          if (err.response?.status == 401) {
            localStorage.clear();
            window.location.assign("/admin/login");
          } else {
            setError(
              err.response?.data?.message || 
              err.message || 
              "ユーザーリストの取得に失敗しました。APIの接続を確認してください。"
            );
            setLoading(false);
            setUsers([]);
          }
        });
    } else {
      window.location.assign("/admin/login");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="product-card">
          <div className="product-card-title">登録者一覧</div>
          <div className="product-card-items">
            {loading && (
              <div style={{ 
                width: "100%", 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "center", 
                padding: "60px 20px",
                flexDirection: "column"
              }}>
                <div style={{
                  width: "50px",
                  height: "50px",
                  border: "4px solid #f3f3f3",
                  borderTop: "4px solid #328849",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                  marginBottom: "20px"
                }}></div>
                <p style={{
                  fontFamily: "hiraginoSansGBW3",
                  fontSize: "16px",
                  color: "#000"
                }}>読み込み中...</p>
              </div>
            )}
            {error && (
              <div style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "60px 20px",
                flexDirection: "column",
                backgroundColor: "#fff3cd",
                borderRadius: "8px",
                margin: "20px 0",
                border: "1px solid #ffc107"
              }}>
                <p style={{
                  fontFamily: "hiraginoSansGBW6",
                  fontSize: "18px",
                  color: "#856404",
                  marginBottom: "10px"
                }}>⚠️ エラーが発生しました</p>
                <p style={{
                  fontFamily: "hiraginoSansGBW3",
                  fontSize: "14px",
                  color: "#856404",
                  textAlign: "center"
                }}>{error}</p>
              </div>
            )}
            {!loading && !error && users.length === 0 && (
              <div style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "60px 20px",
                flexDirection: "column"
              }}>
                <p style={{
                  fontFamily: "hiraginoSansGBW3",
                  fontSize: "18px",
                  color: "#6c757d",
                  textAlign: "center"
                }}>登録者がありません</p>
              </div>
            )}
            {!loading && !error && users.length > 0 && (
              <table>
                <thead style={{ backgroundColor: "#F1F3F9" }}>
                  <tr>
                    <td
                      style={{
                        width: "60px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      No
                    </td>
                    <td
                      style={{
                        width: "80px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      お名前
                    </td>
                    <td
                      style={{
                        width: "120px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      ログインID
                    </td>
                    {/* <td  style={{width:"120px", border:"solid 1px", textAlign:"center",  margin:0}}>登録日時</td> */}
                    <td
                      style={{
                        width: "600px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    >
                      URL
                    </td>
                    <td
                      style={{
                        width: "120px",
                        border: "solid 1px",
                        textAlign: "center",
                        margin: 0,
                      }}
                    ></td>
                  </tr>
                </thead>
                <tbody>
                  {users.map((item, index) => (
                    <tr key={index}>
                      <td
                        style={{
                          width: "80px",
                          border: "solid 1px",
                          textAlign: "center",
                          margin: 0,
                        }}
                      >
                        {index + 1}
                      </td>
                      <td
                        style={{
                          width: "80px",
                          border: "solid 1px",
                          textAlign: "center",
                          margin: 0,
                        }}
                      >
                        {item.username}
                      </td>
                      <td
                        style={{
                          width: "120px",
                          border: "solid 1px",
                          textAlign: "center",
                          margin: 0,
                        }}
                      >
                        {item.email}
                      </td>
                      {/* <td  style={{width:"120px", border:"solid 1px", textAlign:"center",  margin:0}}>登録日時</td> */}
                      <td
                        style={{
                          width: "600px",
                          border: "solid 1px",
                          textAlign: "center",
                          margin: 0,
                        }}
                      >{`https://royaljapan.asia/${item.id}`}</td>
                      <td
                        style={{
                          width: "120px",
                          border: "solid 1px",
                          textAlign: "center",
                          margin: 0,
                        }}
                      >
                        <button
                          onClick={() => router.push(`/admin/user/${item.id}`)}
                          style={{ padding: "5px 15px" }}
                        >
                          {" "}
                          設定{" "}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default UserList;
