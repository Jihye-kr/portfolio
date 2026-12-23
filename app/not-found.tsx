import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap block">
      <h1 className="block-title">찾는 페이지가 없습니다</h1>
      <p className="lead">주소가 바뀌었거나 잘못 입력된 것 같습니다.</p>
      <p>
        <Link href="/">첫 화면으로 가기</Link>
      </p>
    </section>
  );
}
