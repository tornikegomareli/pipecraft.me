import { useEffect } from "react";
import Loading from "../components/Loading";
import Rows from "../components/Rows";
import { useFetch } from "../hooks/useFetch";
import { type PostItem, type PostsBySection, formatMonthYear, writing } from "../lib/posts";

const rows = (posts: PostItem[]) =>
  posts.map((p) => ({
    key: p.slug,
    title: p.title,
    sub: (
      <>
        {p.spoiler && <span className="wr-spoiler">{p.spoiler}</span>}
        <span className="wr-meta">
          {formatMonthYear(p.date)} · {p.readingTime} min read
        </span>
      </>
    ),
    to: `/${p.section}/${p.slug}`,
  }));

// Every essay and article, newest first, on a page of its own
export default function Writing() {
  const { data, loading } = useFetch<PostsBySection>("/api/posts");
  const all = writing(data);
  const essays = all.filter((p) => p.section === "essays");
  const articles = all.filter((p) => p.section !== "essays");

  useEffect(() => {
    document.title = "Writing — Tornike Gomareli";
    return () => {
      document.title = "Tornike Gomareli";
    };
  }, []);

  return (
    <div className="enter wr">
      <header className="head rise">
        <h1>Writing</h1>
        {all.length > 0 && <p>{all.length} essays and articles</p>}
      </header>
      {loading ? (
        <Loading />
      ) : (
        [
          { title: "Essays", posts: essays },
          { title: "Articles", posts: articles },
        ].map(
          (s) =>
            s.posts.length > 0 && (
              <section key={s.title} className="wr-section">
                <h2 className="wr-label">{s.title}</h2>
                <Rows rows={rows(s.posts)} />
              </section>
            ),
        )
      )}
    </div>
  );
}
