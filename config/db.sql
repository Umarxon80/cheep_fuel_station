-- Active: 1755252374376@@127.0.0.1@3306@cheap_fuel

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

SELECT * FROM gas_station_branch gsb JOIN gas_station g on gsb.gas_station_id=g.id
WHERE g.id=2


SELECT * FROM fuel_types ft LEFT JOIN gas_station_fuel_type gsf on ft.id=gsf.fuel_type_id
LEFT JOIN gas_station_branch gsb on gsb.id=gsf.gas_station_branch_id
WHERE ft.id=2

SELECT MIN(gsf.price) FROM gas_station_fuel_type gsf on ft.id=gsf.fuel_type_id WHERE ft.id=4

SELECT * FROM gas_station_fuel_type
WHERE price=(SELECT min(price) FROM gas_station_fuel_type gsf on ft.id=gsf.fuel_type_id WHERE ft.id=2)
and gas_station_fuel_type.fuel_type_id

CREATE PROCEDURE if not EXISTS selectFueltypes()
begin 
SELECT * FROM fuel_types;
END

call `selectFueltypes`()

SELECT * FROM fuel_types

show TABLES

CREATE Table fuel_types_logs(
    id INT AUTO_INCREMENT PRIMARY KEY,
    row_id INT NOT NULL,
    log VARCHAR(255)NOT NULL,
    time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)

drop Trigger if EXISTS insert_fuel_type

CREATE Trigger if not EXISTS insert_fuel_type
AFTER INSERT on fuel_types
for  EACH ROW
BEGIN
    INSERT INTO fuel_types_logs set row_id=NEW.id , log="New row inserted";
END

SELECT * FROM fuel_types_logs


UPDATE fuel_types SET name="test" WHERE id=5

CREATE Trigger if not EXISTS update_fuel_type
BEFORE UPDATE on fuel_types
for EACH ROW
BEGIN
    INSERT INTO fuel_types_logs set row_id=NEW.id , log="Row is updated";
END

CREATE Trigger if not EXISTS Del_fuel_type
AFTER DELETE on fuel_types
for EACH ROW
BEGIN
    INSERT INTO fuel_types_logs set row_id=OLD.id , log="Row is deleted";
END



CREATE TABLE gas_station_branch_backup(
    id INT PRIMARY KEY AUTO_INCREMENT,
    gas_station_branch_id INT NOT NULL,
    gas_station_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    log VARCHAR(255)NOT NULL,
    time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE Trigger  if not EXISTS insert_branch
AFTER INSERT on gas_station_branch
for EACH ROW
BEGIN
    insert INTO gas_station_branch_backup 
    set  
    gas_station_branch_id=new.id,
    gas_station_id =NEW.gas_station_id,
    name =NEW.name,
    address  =NEW.address,
    location  =NEW.location,
    phone_number  =NEW.phone_number,
    log ="New gas_station_branch is added";
END

CREATE Trigger  if not EXISTS update_branch
AFTER UPDATE on gas_station_branch
for EACH ROW
BEGIN
    insert INTO gas_station_branch_backup 
    set  
    gas_station_branch_id=new.id,
    gas_station_id =NEW.gas_station_id,
    name =NEW.name,
    address  =NEW.address,
    location  =NEW.location,
    phone_number  =NEW.phone_number,
    log ="New gas_station_branch is updated";
END

CREATE Trigger  if not EXISTS delete_branch
BEFORE DELETE on gas_station_branch
for EACH ROW
BEGIN
    insert INTO gas_station_branch_backup 
    set  
    gas_station_branch_id=Old.id,
    gas_station_id =Old.gas_station_id,
    name =Old.name,
    address  =Old.address,
    location  =Old.location,
    phone_number  =Old.phone_number,
    log ="Old gas_station_branch is deleted";
END

SELECT * FROM gas_station_branch_backup


CREATE Trigger  if not EXISTS update_fuel_is_exists
AFTER INSERT on gas_station_fuel_type
for EACH ROW
BEGIN
    IF NEW.is_exists = FALSE 
    THEN UPDATE gas_station_fuel_type 
    SET price = 0  
    WHERE id = NEW.id;
    END IF;
END

CREATE Trigger  if not EXISTS update_fuel_is_exists
AFTER UPDATE on gas_station_fuel_type
for EACH ROW
BEGIN
    IF New.is_exists = FALSE 
    THEN UPDATE gas_station_fuel_type 
    SET price = 0  
    WHERE id = NEW.id;
    END IF;
END



CREATE Table fuel_type_log(
    id INT PRIMARY KEY AUTO_INCREMENT,
    gas_station_fuel_type INT NOT NULL,
    gas_station_branch_id INT NOT NULL,
    fuel_type_id INT NOT NULL,
    price DECIMAL(8, 2) NOT NULL,
    new_price DECIMAL(8, 2) NOT NULL
)



CREATE TRIGGER update_of_prise
BEFORE UPDATE ON gas_station_fuel_type
FOR EACH ROW
BEGIN
    INSERT INTO fuel_type_log
    SET  
    gas_station_fuel_type = OLD.id,
    gas_station_branch_id = OLD.gas_station_branch_id,
    fuel_type_id = OLD.fuel_type_id,
    price = OLD.price,
    new_price = NEW.price;
END;
