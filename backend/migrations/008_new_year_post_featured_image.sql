UPDATE blog_posts
SET cover_image_url = '/bc634a55-c989-44d0-9326-19dd1ecb8b5b.png',
    cover_image_alt = 'Person reflecting on New Year goals beside fireworks',
    updated_at = NOW()
WHERE slug = '1-january-2027-a-new-year-but-not-a-happy-start-'
  AND status = 'published'
  AND cover_image_url IS NULL;
