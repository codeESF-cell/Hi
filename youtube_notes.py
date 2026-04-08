import re
import sys
import os
import anthropic
from youtube_transcript_api import YouTubeTranscriptApi

def extract_video_id(url):
    patterns = [
        r"(?:v=|\/)([0-9A-Za-z_-]{11})",
        r"youtu\.be\/([0-9A-Za-z_-]{11})",
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None

def get_transcript(video_id):
    transcript = YouTubeTranscriptApi.get_transcript(video_id)
    return " ".join(entry["text"] for entry in transcript)

def summarize_to_notes(transcript_text):
    client = anthropic.Anthropic()
    with client.messages.stream(
        model="claude-opus-4-6",
        max_tokens=1024,
        messages=[{
            "role": "user",
            "content": (
                "Here is the transcript of a YouTube video:\n\n"
                f"{transcript_text}\n\n"
                "Give me exactly 20 short, simple notes from this video. "
                "Each note should be one sentence. Number them 1-20."
            )
        }]
    ) as stream:
        print("\n📋 20 Notes from the video:\n")
        for text in stream.text_stream:
            print(text, end="", flush=True)
        print("\n")

def main():
    if len(sys.argv) > 1:
        url = sys.argv[1]
    else:
        url = input("Paste the YouTube video link: ").strip()

    video_id = extract_video_id(url)
    if not video_id:
        print("❌ Could not find a valid YouTube video ID in that link.")
        sys.exit(1)

    print(f"🔍 Fetching transcript for video: {video_id}")
    try:
        transcript = get_transcript(video_id)
    except Exception as e:
        print(f"❌ Could not get transcript: {e}")
        sys.exit(1)

    print(f"✅ Transcript fetched ({len(transcript.split())} words). Summarizing...")
    summarize_to_notes(transcript)

if __name__ == "__main__":
    main()
