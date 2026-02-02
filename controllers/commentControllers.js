const Comment = require('../models/Comment');
const Task = require('../models/Project');
const {getIO} = require('../socket');

const createComment = async (req,res) => {
    try {
    const { text, taskId } = req.body;
    const userId = req.user.id;

    if (!text || !taskId) {
      return res.status(400).json({ message: 'Comment text and task ID are required' });
    }

    const comment = await Comment.create({ text, task: taskId, user: userId });

    // Optional: push comment into the task's comment array
    await Task.findByIdAndUpdate(taskId, {
      $push: { comments: comment._id }
    });

    const populatedComment = await comment.populate('user', 'username email');

    getIO().emit('CommentCreated',populatedComment);
    res.status(201).json(populatedComment);
    } catch (error) {
    console.error('Error creating comment:', error);
    res.status(500).json({ message: 'Failed to create comment' });
    }
}

const getCommentsByTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const comments = await Comment.find({ task: taskId })
      .populate('user', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ message: 'Failed to fetch comments' });
  }
};

const deleteComment = async (req,res) => {
  try {
    const {commentId} = req.params;
    const foundComment = await Comment.findById(commentId);
    if(!foundComment){
      return res.status(404).json({message:'Comment not found'});
    };
    if (req.user.id !== foundComment.user.toString()){
      return res.status(403).json({message:'Unauthorized access!!'});
    }
    await foundComment.deleteOne();
    
    getIO().emit('CommentDeleted',commentId);

    res.status(200).json({message:'Comment Deleted!'});
  } catch (error) {
    console.error('Error during Comment deletion',error);
    res.status(500).json({message:'Failed to Delete Comment'})
  }
};

module.exports = {
  createComment,
  getCommentsByTask,
  deleteComment
};

