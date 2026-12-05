async function fetchUserDashboard(userId) {
  const [profileRes, postsRes] = await Promise.all([
    fetch(`/api/users/${userId}`),
    fetch(`/api/users/${userId}/posts`),
  ]);

  if (!profileRes.ok || !postsRes.ok) {
    throw new Error("Failed to load dashboard data");
  }

  const [profile, posts] = await Promise.all([
    profileRes.json(),
    postsRes.json(),
  ]);

  return {
    name: profile?.name ?? "Anonymous",
    postCount: posts.length,
    latestPost: posts[0] ?? null,
  };
}
