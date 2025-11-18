import { useState, useEffect } from 'react';
import { getUsers, createPost, updatePost } from '../services/api';

const PostForm = ({ post, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        userId: ''
    });
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        if (post) {
            setFormData({
                title: post.title,
                content: post.content,
                userId: post.userId
            });
        } else {
            setFormData({
                title: '',
                content: '',
                userId: ''
            });
        }
    }, [post]);

    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (post) {
                await updatePost(post.id, formData);
            } else {
                await createPost(formData);
            }
            setFormData({
                title: '',
                content: '',
                userId: ''
            });
            onSuccess();
        } catch (error) {
            alert('Gagal menyimpan data');
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-body">
                <h5 className="card-title">
                    {post ? 'Edit' : 'Tambah'} Post
                </h5>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Judul</label>
                        <input
                            type="text"
                            className='form-control'
                            value={formData.title}
                            onChange={handleChange}
                            name='title'
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Konten</label>
                        <textarea
                            className="form-control"
                            value={formData.content}
                            onChange={handleChange}
                            name='content'
                            rows="5"
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Author</label>
                        <select
                            name="userId"
                            className="form-select"
                            value={formData.userId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Pilih User</option>
                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type='submit' className="btn btn-primary">Simpan</button>
                    {post && (
                        <button
                            type='button'
                            className="btn btn-secondary ms-2"
                            onClick={() => {
                                setFormData({
                                    title: '',
                                    content: '',
                                    userId: ''
                                });
                                onSuccess();
                            }}
                        >
                            Batal
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
};

export default PostForm;