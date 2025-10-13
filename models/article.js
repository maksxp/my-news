'use strict';

module.exports = (sequelize, DataTypes) => {
  const Article = sequelize.define('Article', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'title',
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: 'content',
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
    tableName: 'articles',
    timestamps: true,
  });

  Article.associate = function(models) {
    Article.hasMany(models.Comment, { foreignKey: 'articleId' });

    Article.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return Article;
};
