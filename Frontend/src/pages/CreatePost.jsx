import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const CreatePost = () => {

    const navigate = useNavigate();
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const formData = new FormData(e.target)

        try {
            await axios.post("http://localhost:3000/create-post", formData);
            navigate('/feed');
        } catch (err) {
            console.log(err);
            alert("Error creating post");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className='creat-post-section'>
            <h1>Create Post</h1>

            <form onSubmit={handleSubmit}>
                <input type="file" name="image" accept="image/*" />
                <input type="text" name="caption" placeholder="Enter Caption" required />
                <button type="submit">
                    {loading ? "Posting..." : "Submit"}
                </button>
            </form>
        </section>
    )
}

export default CreatePost;
