export async function searchWikipedia({
  query,
}: {
  query: string;
}) {
  try {
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`
    );

    const data : any = await response.json();

    return {
      success: true,
      data: {
        title: data.title,
        summary: data.extract,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: String(error),
    };
  }
}