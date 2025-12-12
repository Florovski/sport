import React, { useCallback, useEffect, useState } from "react";
import { getPosts, createPost, updatePost, deletePost } from "../../api/api";

export const useGetPosts = ()=>{
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1)
    const [editId, setEditId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editBody, setEditBody] = useState('');

  useEffect(() => {
    
    handleGetPage()   
  }, []);

  useEffect(()=>{
    handleGetPage()
  },[page])

const setPaginationPage = useCallback((page)=>{
    if(page){
        setPage(page)
    }
    else{
        setPage( page + 1)
    }
},[])

    const handleGetPage =useCallback(()=>{
        setLoading(true);
        getPosts(page)
          .then(res => setPosts(res.data))
          .catch(() => setError("Ошибка загрузки новостей"))
          .finally(() => setLoading(false));
    },[page])

    const handleAdd = () => {
        setLoading(true);
        createPost({ title: "Новая новость", body: "Текст новой новости" })
          .then(res => setPosts([res.data, ...posts]))
          .catch(() => setError("Ошибка добавления"))
          .finally(() => setLoading(false));
      };
    
    
      const handleDelete = (id) => {
        setLoading(true);
        deletePost(id)
          .then(() => setPosts(posts.filter(p => p.id !== id)))
          .catch(() => setError("Ошибка удаления"))
          .finally(() => setLoading(false));
      };
    
      const startEdit = post => {
        setEditId(post.id);
        setEditTitle(post.title);
        setEditBody(post.body);
      };
    
      const saveEdit = (id) => {
        setLoading(true);
        updatePost(id, { title: editTitle, body: editBody })
          .then(res => setPosts(posts.map(p => p.id === id ? res.data : p)))
          .catch(() => setError("Ошибка сохранения"))
          .finally(() => setLoading(false));
        setEditId(null);
        setEditTitle('');
        setEditBody('');
      };

    return {posts, loading, error, setPage:setPaginationPage, editId, saveEdit, editBody, editTitle, startEdit, handleDelete, handleAdd,page}
}