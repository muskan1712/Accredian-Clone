export async function POST(request) {
  try {
    const data = await request.json();

    // Basic validation
    if (!data.name || !data.email) {
      return Response.json(
        { success: false, message: "Name and email are required." },
        { status: 400 }
      );
    }

    // For now, just log it — later this could save to a database,
    // send an email, or push to a Google Sheet / CRM
    console.log("New lead received:", data);

    return Response.json({ success: true, message: "Lead received!" });
  } catch (error) {
    return Response.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}