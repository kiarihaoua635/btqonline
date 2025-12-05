CREATE DATABASE btqOnline_bd;

USE btqOnline_bd;

CREATE TABLE PRODUIT(id int primary key auto_increment, nom varchar(100) not null, description text, prix decimal(10,2) not null, imageURL varchar(255));

CREATE TABLE IF NOT EXISTS admins(id int primary key auto_increment, pseudo varchar(50) not null, password varchar(255) not null unique);

insert into admins(pseudo, password) values ('Kiari_Haoua', '$2b$10$8CJHADpLpfVDUdfXlofA9.Q9fRrLQ0qxZPV/CWq3Naks.dAPhoK7K');

insert into admins(pseudo, password) values ('Kiari', '$2b$10$UOy29WrmmBH7FLx5RZsGlOmWqaATQpNQORViabV20XlOmzrjmJhzK');

insert into admins(pseudo, password) values ('Haoua', '$2b$10$T9fjdLeU6ipgdePTtRfjGuULVerXnSvAxYyd8N1AXVc1U/d8uOCn6');

INSERT INTO PRODUIT(nom, description, prix, imageURL) values ('Pommade magique', 'Accelere la pousse des cheveux en 7 jours', 5000, 'default1.jpg');

INSERT INTO PRODUIT(nom, description, prix, imageURL) values ('Huile reparatrice', 'Repare et nourrit les cheveux', 4000, 'default2.jpg');

INSERT INTO PRODUIT(nom, description, prix, imageURL) values ('Creme coiffant', 'Pour des boucles bien definies', 4000, 'default3.jpg');

INSERT INTO PRODUIT (nom, description, prix, imageURL)
VALUES 
('Produit A', 'Description du produit A', 5000, '/images/image/img1.jpg'),
('Produit B', 'Description du produit B', 7500, '/images/image/img2.jpg');
('Produit c', 'Description du produit ', 6000, '/images/image/img3.jpg');
('Produit c', 'Description du produit ', 6000, '/images/image/img4.jpg');
('Produit c', 'Description du produit ', 6000, '/images/image/img5.jpg');
