
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        id: Int
        name: String
        age: Int
        course: String
    }
`);

// Define data and resolver functions
const root = {
    hello: () => {
        return "Hello GraphQL!";
    },

    student: () => {
        return {
            id: 1,
            name: "Nitya",
            age: 20,
            course: "CSE"
        };
    }
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("Server running at http://localhost:4000/graphql");
});
