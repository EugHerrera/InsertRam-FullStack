import React from 'react';

function BlogCard({ title, description, img, date, link }) {
  return (
    <div className="col-md-6">
      <div className="card shadow h-100">
        <a href={link}>
          <img src={img} className="card-img-top" alt={title} />
        </a>
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <p className="text-muted small">{date}</p>
          <a href={link} className="btn btn-primary">Leer más</a>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
