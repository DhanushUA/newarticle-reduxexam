
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
    getArticles,
    addArticle
} from "../redux/articleSlice";

function Home() {

    const dispatch = useDispatch();

    // Get Redux state
    const { articles, loading, error } = useSelector(
        state => state.articleReducer
    );

    // Search state
    const [search, setSearch] = useState("");

    // Form state
    const [form, setForm] = useState({
        title: "",
        desc: "",
        season: "",
        episode: ""
    });

    // Fetch articles on page load
    useEffect(() => {
        dispatch(getArticles());
    }, [dispatch]);

    // Search articles
    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(search.toLowerCase())
    );

    // Adding  article
    const handleAdd = () => {

        if (
            !form.title.trim() ||
            !form.desc.trim() ||
            !form.season ||
            !form.episode
        ) {
            alert("Please fill all fields");
            return;
        }

        dispatch(addArticle({
            title: form.title,
            desc: form.desc,
            season: Number(form.season),
            episode: Number(form.episode)
        }));

        //   clear form
        setForm({
            title: "",
            desc: "",
            season: "",
            episode: ""
        });
    };

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                News Article Management
            </h2>

            {/* Search */}
            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search articles by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Add Article Form */}
            <form
                className="card card-body mb-4"
                onSubmit={handleAdd}
            >

                <h4 className="mb-3">Add New Article</h4>

                <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Article Title"
                    value={form.title}
                    onChange={(e) => setForm({
                        ...form,
                        title: e.target.value
                    })}
                    required
                />

                <textarea
                    className="form-control mb-2"
                    placeholder="Description"
                    value={form.desc}
                    onChange={(e) => setForm({
                        ...form,
                        desc: e.target.value
                    })}
                    required
                />

                <input
                    type="number"
                    className="form-control mb-2"
                    placeholder="Season"
                    value={form.season}
                    onChange={(e) => setForm({
                        ...form,
                        season: e.target.value
                    })}
                    required
                />

                <input
                    type="number"
                    className="form-control mb-2"
                    placeholder="Episode Number"
                    value={form.episode}
                    onChange={(e) => setForm({
                        ...form,
                        episode: e.target.value
                    })}
                    required
                />

                <button
                    type="submit"
                    className="btn btn-success"
                >
                    Add Article
                </button>

            </form>

            {/* Loading */}
            {loading && (
                <h4 className="text-center">Loading...</h4>
            )}

            {/* Error */}
            {error && (
                <p className="text-danger text-center">
                    {error}
                </p>
            )}

            {/* Article Cards */}
            <div className="row">

                {!loading && filteredArticles.map(article => (

                    <div
                        className="col-md-4 mb-3"
                        key={article.id}
                    >

                        <div className="card h-100 shadow-sm">

                            <div className="card-body">

                                <h5 className="card-title">
                                    {article.title}
                                </h5>

                                <p className="card-text">
                                    {article.desc}
                                </p>

                                <p>
                                    Season: {
                                        article.season ??
                                        article.number?.split("-")[0]
                                    }
                                </p>

                                <p>
                                    Episode: {
                                        article.episode ??
                                        article.number?.split("-")[1]
                                    }
                                </p>


                                <button
                                  className="btn btn-danger"
                                onClick={() => dispatch(deleteArticle(article.id))}
>
    Delete
</button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

            {/* No results */}
            {!loading && filteredArticles.length === 0 && (
                <h5 className="text-center text-muted">
                    No articles found!
                </h5>
            )}

        </div>
    );
}

export default Home;
