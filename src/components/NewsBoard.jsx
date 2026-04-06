import { useEffect, useState } from "react"
import NewsItems from "./NewsItems"

function NewsBoard({ category }) {

    const [articals, setArticals] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setLoading(true)

        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`

        fetch(url)
            .then(res => res.json())
            .then(data => {
                setArticals(data.articles || [])
                setLoading(false)
            })
            .catch(() => setLoading(false))

    }, [category])

    return (
        <div>
            <h2 className="text-center">
                Latest <span className="badge bg-danger">{category}</span> News
            </h2>

            {loading && <p className="text-center">Loading... ⏳</p>}

            {!loading && articals.length === 0 && (
                <p className="text-center">No news found</p>
            )}
            <div className="news-container">
                {articals.map((news, index) => (
                    <NewsItems
                        key={index}
                        title={news.title}
                        description={news.description}
                        src={news.urlToImage}
                        url={news.url}
                    />
                ))}
            </div>
        </div>
    )
}

export default NewsBoard