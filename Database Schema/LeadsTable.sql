CREATE TABLE leads (

 id UUID PRIMARY KEY,

 name VARCHAR(100)
 NOT NULL,

 company VARCHAR(100)
 NOT NULL,

 email VARCHAR(255)
 NOT NULL,

 phone VARCHAR(20)
 NOT NULL,

 source VARCHAR(100)
 NOT NULL,

 status VARCHAR(50)
 NOT NULL,

 notes TEXT,

 created_at TIMESTAMP,

 updated_at TIMESTAMP

);