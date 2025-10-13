'use strict';

module.exports = (sequelize, DataTypes) => {
  const Comment = sequelize.define('Comment', {
    content: {
      type: DataTypes.STRING,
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
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'user_id',
    },
    articleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'article_id',
    },
  }, {
    tableName: 'comments',
    timestamps: true,
  });

  Comment.associate = function(models) {
    Comment.belongsTo(models.Article, { foreignKey: 'articleId' });

    Comment.belongsTo(models.User, { foreignKey: 'userId' });
  };

  return Comment;
};
