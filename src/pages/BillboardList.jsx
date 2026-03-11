import React, { useState, useEffect } from "react";
import { getBillboards } from "../service/billboardService";
import { Link } from "react-router-dom";

export default function BillboardList() {
  const [billboards, setBillboards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBillboards();
  }, []);

  const loadBillboards = async () => {
    try {
      const res = await getBillboards();
      setBillboards(res.documents);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading billboards...</div>;

  return (
    <div>
      <div className="hed">
        <h1 className="text-4xl font-bold">Billboards</h1>
        <Link to="/billboards/create" className="hedbut">
          + New Billboard
        </Link>
        <Link to="/tags/billboard" className="hedbut">
          + tag Billboard
        </Link>
      </div>

      <div className="blog-grid">
        {billboards.map((billboard) => (
          <Link
            to={`/billboards/${billboard.$id}`}
            key={billboard.$id}
            className="blog-card"
          >
            {billboard.image && (
              <img
                src={billboard.image}
                alt={billboard.title}
                className="blog-imagee"
              />
            )}
            <div className="blog-contentt">
              <h2 className="blog-titlee">{billboard.title}</h2>
              {billboard.subtitle && (
                <p className="blog-descriptionn">{billboard.subtitle}</p>
              )}
              <div className="blog-tagss">
                {JSON.parse(billboard.tags || "[]").map((tag, index) => (
                  <span key={index} className="blog-tagg">
                    {tag}
                  </span>
                ))}
              </div>
              {billboard.author && (
                <p className="blog-footer">By {billboard.author}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
