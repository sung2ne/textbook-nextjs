import { createPost } from '@/actions/post';

export default function NewPostPage() {
  return (
    <div>
      <h1>새 글 작성</h1>
      <form action={createPost}>
        <input name="title" placeholder="제목" required />
        <textarea name="content" placeholder="내용" required />
        <button type="submit">게시</button>
      </form>
    </div>
  );
}
