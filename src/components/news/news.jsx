
import { Card } from "../card/card";
import { useAuth } from "../context/AuthContext";
import { useGetPosts } from "../hooks/useGetPosts";
import { Pagination } from "../pagination/pagination";
import { RenderError } from "../renderError/render-error";

const News = () => {
  const { isAdmin, logout } = useAuth();
  const {posts, loading, error, setPage, handleDelete, handleAdd, editBody, editId, editTitle,page} = useGetPosts()

  return (
    <div className="news-container">
      <div className="news-title">Новости клуба</div>
      {isAdmin && (
        <div className="admin-panel">
          <button className="add-btn" onClick={handleAdd}>Добавить новость</button>
          <button style={{marginLeft:20}} onClick={logout}>Выйти из админки</button>
        </div>
      )}
      {loading ? (
        <div style={{textAlign:"center", color:"#ffd452"}}>Загрузка...</div>
      ) : (
        posts.map(post => (
          <div key={post.id} className="news-post">
           <Card {...post}/>
            {isAdmin && (
              <div className="news-actions">
                {editId === post.id ? (
                  <>
                    <input className="edit-input"
                      value={editTitle}
                      onChange={e => setEditTitle(e.target.value)}
                      placeholder="Заголовок"
                    />
                    <input className="edit-input"
                      value={editBody}
                      onChange={e => setEditBody(e.target.value)}
                      placeholder="Текст"
                    />
                    <button onClick={() => saveEdit(post.id)}>Сохранить</button>
                    <button onClick={() => setEditId(null)}>Отмена</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(post)}>✎</button>
                    <button onClick={() => handleDelete(post.id)}>✖</button>
                  </>
                )}
              </div>
            )}
          </div>
        ))
      )}
      {error && <RenderError/>}
     <Pagination page={page} setPage={setPage} limit={5}/>
    </div>
  );
};

export default News;
