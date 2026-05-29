// 美的一瞬间 - 交互脚本

// 示例图片数据
const samplePhotos = [
    {
        id: 1,
        image: 'https://picsum.photos/400/300?random=1',
        title: '夕阳下的海滩',
        description: '金色的阳光洒在海面上，波光粼粼，美得让人心醉。',
        author: '小明',
        likes: 128,
        comments: []
    },
    {
        id: 2,
        image: 'https://picsum.photos/400/300?random=2',
        title: '城市夜景',
        description: '霓虹灯闪烁，城市的夜晚别有一番风味。',
        author: '小红',
        likes: 256,
        comments: []
    },
    {
        id: 3,
        image: 'https://picsum.photos/400/300?random=3',
        title: '山间晨雾',
        description: '清晨的山谷，薄雾缭绕，宛如仙境。',
        author: '摄影师阿杰',
        likes: 89,
        comments: []
    }
];

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    loadPhotos();
    setupUploadArea();
});

// 加载图片
function loadPhotos() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;
    
    gallery.innerHTML = '';
    
    samplePhotos.forEach(photo => {
        const card = createPhotoCard(photo);
        gallery.appendChild(card);
    });
}

// 创建图片卡片
function createPhotoCard(photo) {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.innerHTML = `
        <img src="\({photo.image}" alt="\){photo.title}">
        <div class="photo-info">
            <h3 class="photo-title">${photo.title}</h3>
            <p class="photo-desc">${photo.description}</p>
            <div class="photo-meta">
                <span class="photo-author">📷 ${photo.author}</span>
                <div class="photo-actions">
                    <button onclick="likePhoto(\({photo.id})" title="点赞">❤️ \){photo.likes}</button>
                    <button onclick="showComments(\({photo.id})" title="评论">💬 \){photo.comments.length}</button>
                </div>
            </div>
            <div class="comments-section" id="comments-${photo.id}" style="display: none;">
                <div class="comment-input">
                    <input type="text" placeholder="写下你的评论..." id="comment-input-${photo.id}">
                    <button onclick="addComment(${photo.id})">发送</button>
                </div>
            </div>
        </div>
    `;
    return card;
}

// 点赞功能
function likePhoto(photoId) {
    const photo = samplePhotos.find(p => p.id === photoId);
    if (photo) {
        photo.likes++;
        loadPhotos();
    }
}

// 显示/隐藏评论
function showComments(photoId) {
    const commentsSection = document.getElementById(`comments-${photoId}`);
    if (commentsSection) {
        commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
    }
}

// 添加评论
function addComment(photoId) {
    const input = document.getElementById(`comment-input-${photoId}`);
    if (input && input.value.trim()) {
        const photo = samplePhotos.find(p => p.id === photoId);
        if (photo) {
            photo.comments.push({
                author: '访客',
                content: input.value.trim()
            });
            input.value = '';
            loadPhotos();
            showComments(photoId);
        }
    }
}

// 设置上传区域
function setupUploadArea() {
    const uploadArea = document.getElementById('upload-area');
    if (!uploadArea) return;
    
    uploadArea.addEventListener('click', function() {
        showModal();
    });
}

// 显示上传模态框
function showModal() {
    const modal = document.getElementById('upload-modal');
    if (modal) {
        modal.classList.add('active');
    }
}

// 关闭模态框
function closeModal() {
    const modal = document.getElementById('upload-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// 提交新照片（示例功能）
function submitPhoto() {
    const title = document.getElementById('photo-title').value;
    const description = document.getElementById('photo-desc').value;
    const author = document.getElementById('photo-author').value;
    
    if (title && description && author) {
        const newPhoto = {
            id: samplePhotos.length + 1,
            image: `https://picsum.photos/400/300?random=${samplePhotos.length + 1}`,
            title: title,
            description: description,
            author: author,
            likes: 0,
            comments: []
        };
        
        samplePhotos.unshift(newPhoto);
        loadPhotos();
        closeModal();
        
        // 清空表单
        document.getElementById('photo-title').value = '';
        document.getElementById('photo-desc').value = '';
        document.getElementById('photo-author').value = '';
    } else {
        alert('请填写完整信息！');
    }
}
