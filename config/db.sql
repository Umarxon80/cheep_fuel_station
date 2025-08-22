-- Active: 1755252374376@@127.0.0.1@3306@2_dars

CREATE DATABASE cheap_fuel

use cheap_fuel

CREATE TABLE fuel_types(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE gas_station(
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE gas_station_fuel_type(
    id INT PRIMARY KEY AUTO_INCREMENT,
    gas_station_branch_id INT NOT NULL,
    fuel_type_id INT NOT NULL,
    price DECIMAL(8, 2) NOT NULL,
    is_exists BOOLEAN NOT NULL,
    FOREIGN KEY(gas_station_branch_id) 
    REFERENCES gas_station_branch(id),
    FOREIGN KEY(fuel_type_id) 
    REFERENCES fuel_types(id)
);

CREATE TABLE gas_station_branch(
    id INT PRIMARY KEY AUTO_INCREMENT,
    gas_station_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    FOREIGN KEY(gas_station_id) REFERENCES gas_station(id)
);


SHOW TABLEs


