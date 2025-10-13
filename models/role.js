'use strict';

module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define('Role', {
    name: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      field: 'name',
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'description',
    },
  }, {
    tableName: 'roles',
    timestamps: false,
  });

  Role.associate = function(models) {
    Role.belongsToMany(models.User, { through: models.UserRoles });
  };

  return Role;
};
