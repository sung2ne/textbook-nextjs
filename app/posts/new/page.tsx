import { createPost } from '@/actions/post';

export default function NewPostPage() {
  return (
    <div>
      <h1>새 글 작성</h1>
      <form action={createPost}>
        <div>
          <label htmlFor="title">제목</label>
          <input id="title" name="title" type="text" required />
        </div>
        <div>
          <label htmlFor="content">내용</label>
          <textarea id="content" name="content" required />
        </div>
        <button type="submit">저장</button>
      </form>
    </div>
  );
}
