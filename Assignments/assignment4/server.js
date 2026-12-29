
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const app = express();

// GraphQL Schema
const schema = buildSchema(`

    enum SeatClass {
        SLEEPER
        AC_3
        AC_2
    }

    type Train {
        id: ID!
        trainNumber: String!
        name: String!
        source: String!
        destination: String!
        availableSeats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
        bookings: [Booking!]!
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        seatClass: SeatClass!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerId: ID!
        seatClass: SeatClass!
    }

    type Query {
        searchTrains(
            source: String!,
            destination: String!
        ): [Train!]!

        bookingByPNR(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking!
        cancelTicket(pnr: String!): Booking!
    }
`);

// Train data
let trains = [
    {
        id: "1",
        trainNumber: "12001",
        name: "Shatabdi Express",
        source: "Delhi",
        destination: "Lucknow",
        availableSeats: 3
    },
    {
        id: "2",
        trainNumber: "12002",
        name: "Rajdhani Express",
        source: "Delhi",
        destination: "Mumbai",
        availableSeats: 2
    }
];

// Passenger data
let passengers = [
    { id: "1", name: "Nitya", age: 20 },
    { id: "2", name: "Rahul", age: 21 }
];

// Booking data
let bookings = [];
let nextPNR = 1001;

// Queries and mutations
const root = {

    // Search trains
    searchTrains: ({ source, destination }) => {
        return trains.filter(t =>
            t.source.toLowerCase() === source.toLowerCase() &&
            t.destination.toLowerCase() === destination.toLowerCase()
        );
    },

    // Find booking by PNR
    bookingByPNR: ({ pnr }) => {
        return bookings.find(b => b.pnr === pnr) || null;
    },

    // Book ticket
    bookTicket: ({ input }) => {

        const train = trains.find(t => t.id === input.trainId);
        const passenger = passengers.find(p => p.id === input.passengerId);

        if (!train) {
            throw new GraphQLError("Train not found");
        }

        if (!passenger) {
            throw new GraphQLError("Passenger not found");
        }

        if (train.availableSeats <= 0) {
            throw new GraphQLError("No seats available");
        }

        train.availableSeats--;

        const booking = {
            pnr: String(nextPNR++),
            train,
            passenger,
            seatClass: input.seatClass,
            status: "CONFIRMED"
        };

        bookings.push(booking);

        return booking;
    },

    // Cancel ticket
    cancelTicket: ({ pnr }) => {

        const booking = bookings.find(b => b.pnr === pnr);

        if (!booking) {
            throw new GraphQLError("Booking not found");
        }

        if (booking.status === "CANCELLED") {
            throw new GraphQLError("Ticket already cancelled");
        }

        booking.status = "CANCELLED";
        booking.train.availableSeats++;

        return booking;
    }
};

// Passenger bookings field
const passengerBookings = {
    bookings: (passenger) =>
        bookings.filter(b => b.passenger.id === passenger.id)
};

// GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("GraphQL Server running at http://localhost:4000/graphql");
});
