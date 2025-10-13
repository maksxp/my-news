'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserRoles = sequelize.define('UserRoles', {
    id: {
      type: DataTypes.INTEGER,
      unique: true,
      autoIncrement: true,
      primaryKey: true,
      field: 'id',
    },
    roleId: {
      type: DataTypes.INTEGER,
      references: { model: 'roles', key: 'id' },
      field: 'role_id',
    },
    userId: {
      type: DataTypes.INTEGER,
      references: { model: 'users', key: 'id' },
      field: 'user_id',
    },
  }, {
    tableName: 'user_roles',
    timestamps: false,
  });

  UserRoles.associate = function(models) {
    UserRoles.belongsTo(models.Role, { foreignKey: 'roleId' });
    UserRoles.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return UserRoles;
};
