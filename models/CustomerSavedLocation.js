module.exports = (sequelize, DataTypes) => {
  const CustomerSavedLocation = sequelize.define(
    "CustomerSavedLocation",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        field: "id",
      },
      routeName: {
        type: DataTypes.STRING,
        field: "route_name",
      },
      description: {
        type: DataTypes.TEXT,
      },
      geoLocation: {
        type: DataTypes.JSON,
        field: "geo_location",
      },
      createdAt: {
        type: DataTypes.DATE,
        field: "created_at",
      },
      updatedAt: {
        type: DataTypes.DATE,
        field: "created_at",
      },
    },
    {
      underscored: false,
      freezeTableName: true,
      tableName: "customer_saved_location",
      timestamps: false,
    },
  );

  return CustomerSavedLocation;
};
