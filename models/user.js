'use strict';

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      field: 'email',
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'password',
    },
    isBanned: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_banned',
    },
    banReason: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'ban_reason',
    },
  }, {
    tableName: 'users',
    timestamps: true,
  });

  User.associate = function(models) {
    User.belongsToMany(models.Role, { through: models.UserRoles });

    User.hasMany(models.Comment, { foreignKey: 'userId' });

    User.hasMany(models.Article, { foreignKey: 'userId' });
  };

  return User;
};
