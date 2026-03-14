const config = {
  app: {
    port: process.env.PORT || 3000,
  },
  db: {
    uri: process.env.MONGODB_URI || "mongodb+srv://btho5474_db_user:ZyWGNEUcbKTxY33O@cluster0.uu5pdp3.mongodb.net/?appName=Cluster0",
  },
};

module.exports = config;