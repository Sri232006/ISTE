from groq import Groq

client = Groq(api_key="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")

chat = client.chat.completions.create(
    model="llama3-70b-8192",
    messages=[
        {"role": "user", "content": "hello"}
    ]
)

print(chat.choices[0].message.content)