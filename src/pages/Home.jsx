import SidebarLeft from "../components/SidebarLeft";
import SidebarRight from "../components/SidebarRight";
import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import { posts } from "../data/posts";

export default function Home() {
  return (
    <div style={{ display: "flex", justifyContent: "center", backgroundColor: "#F3F2EF", minHeight: "100vh" }}>
      <div style={{ maxWidth: "1200px", width: "100%", display: "flex", gap: "20px", marginTop: "20px", padding: "0 16px" }}>
        
        <SidebarLeft />

        <div style={{ width: "50%", height: "calc(100vh - 100px)", overflowY: "auto", paddingBottom: "40px" }}>
          <CreatePost />

          {posts.map((p) => (
            <Post key={p.id} data={p} />
          ))}
        </div>

        <SidebarRight />

      </div>
    </div>
  );
}
