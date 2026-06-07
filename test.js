import fs from "fs";
import os from "os";

const users = [{
    first_name: "Dennis",
    last_name: "Jones",
    gender: "male",
    date_of_birth: "1990-01-10",
    email: null,
}, {
    first_name: "Dennis",
    last_name: "Jones",
    gender: "male",
    date_of_birth: "1990-01-10",
    email: null,
}, {
    first_name: "Dennis",
    last_name: "Jones",
    gender: "male",
    date_of_birth: "1990-01-10",
    email: null,
},]

class SQLCommandBuilder {
    currentUser = os.userInfo().username;
    fields = [];
    sqlQuery = "";

    insertInto = (tableName) => {
        if (this.sqlQuery.startsWith("INSERT INTO")) throw Error("INSERT INTO statement already added!");
        this.sqlQuery += `INSERT INTO ${tableName}`;
        return this;
    };
    createDatabase = (name) => {
        if (this.sqlQuery.length != 0) throw Error("Create database method should be first and only method called!")
        if (name.length == 0 || name == null || typeof (name) != "string") throw Error("Database name not valid")
        this.sqlQuery += `CREATE DATABASE ${name};`
        return this;
    }
    autoSetupFromFields = (tableName) => {
        this.insertInto(tableName);
        this.mapItems("columns").mapItems("values");
        return this;
    }
    mapItems = (type = "columns" || "values") => {
        this.sqlQuery += type == "columns" ? "(" : "VALUES (";
        this.fields.map((v) => v[type == "columns" ? 0 : 1]).forEach((v, i, arr) => this.sqlQuery += `${v}${i == arr.length - 1 ? "" : ","}`);
        this.sqlQuery += ")";
        return this;
    }
    execute = () => {
        this.end();
        fs.writeFile(`C:/Users/${this.currentUser}/Desktop/sqlCommand.sql`, this.sqlQuery, () => {
            console.log("writing complete");
        })
    };
    end = () => this.sqlQuery += ";";

    constructor(arr) {
        for (let i = 0; i < arr.length; i++) {
            Object.entries(arr[i]).forEach(e => this.fields.push(e));
        }
    }
}

const builder = new SQLCommandBuilder(users);
builder.autoSetupFromFields("users").execute();
