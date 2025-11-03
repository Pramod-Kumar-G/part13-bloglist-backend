
-- Create Database
CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  author TEXT,
  url TEXT NOT NUll,
  title TEXT NOT NULL,
  likes INT DEFAULT 0
);

-- Add 2 blogs
INSERT INTO blogs (author,url,title,likes) values ('Ram','https://reactify.com','Learn React',4);
INSERT INTO blogs (author,url,title,likes) values ('Sam','https://javascriptum.com','Learn Javascript',9);

