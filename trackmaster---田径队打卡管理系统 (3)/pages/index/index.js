Page({
  data: {
    role: 'ATHLETE', // ATHLETE, COACH, ADMIN
    roleNames: { 'ATHLETE': '队员', 'COACH': '教练员', 'ADMIN': '队长' },
    newContent: '',
    newImage: '',
    currentCommentText: {},
    pendingCount: 1,
    checkIns: [
      {
        id: '1',
        athleteName: '张同学',
        athleteAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhang',
        content: '今日核心力量训练：平板支撑 3min*3，侧支撑 2min*2。感觉核心稳定性有进步。',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600',
        date: '08:45',
        status: 'PENDING',
        comments: []
      }
    ]
  },

  // 切换身份逻辑
  toggleRole() {
    const roles = ['ATHLETE', 'COACH', 'ADMIN'];
    let idx = roles.indexOf(this.data.role);
    let next = roles[(idx + 1) % roles.length];
    this.setData({ role: next });
    wx.showToast({ title: `切换至${this.data.roleNames[next]}模式`, icon: 'none' });
  },

  onInputContent(e) {
    this.setData({ newContent: e.detail.value });
  },

  chooseImage() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      success: (res) => {
        this.setData({ newImage: res.tempFilePaths[0] });
      }
    });
  },

  submitCheckIn() {
    if (!this.data.newContent) {
      wx.showToast({ title: '请输入训练内容', icon: 'none' });
      return;
    }
    const newEntry = {
      id: Date.now().toString(),
      athleteName: '我',
      athleteAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Me',
      content: this.data.newContent,
      image: this.data.newImage,
      date: '刚刚',
      status: 'PENDING',
      comments: []
    };
    this.setData({
      checkIns: [newEntry, ...this.data.checkIns],
      newContent: '',
      newImage: '',
      pendingCount: this.data.pendingCount + 1
    });
    wx.showToast({ title: '打卡成功！' });
  },

  onCommentInput(e) {
    const { id } = e.currentTarget.dataset;
    let comments = this.data.currentCommentText;
    comments[id] = e.detail.value;
    this.setData({ currentCommentText: comments });
  },

  submitComment(e) {
    const { id } = e.currentTarget.dataset;
    const text = this.data.currentCommentText[id];
    if (!text) {
      wx.showToast({ title: '请输入点评', icon: 'none' });
      return;
    }
    
    const newList = this.data.checkIns.map(item => {
      if (item.id === id) {
        return { 
          ...item, 
          status: 'REVIEWED', 
          comments: [{ id: Date.now().toString(), content: text, date: '刚刚' }] 
        };
      }
      return item;
    });
    this.setData({ 
      checkIns: newList, 
      pendingCount: Math.max(0, this.data.pendingCount - 1) 
    });
    wx.showToast({ title: '已点评' });
  },

  previewImage(e) {
    wx.previewImage({ urls: [e.currentTarget.dataset.src] });
  }
})