from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
import ollama

DB_PATH = "vectorstore"

embedding = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

vectordb = Chroma(
    persist_directory=DB_PATH,
    embedding_function=embedding
)

retriever = vectordb.as_retriever(search_kwargs={"k": 3})

def ask_question(query):

    docs = retriever.invoke(query)

    context = "\n\n".join([
        doc.page_content for doc in docs
    ])

    prompt = f"""
Answer ONLY from the context below.

Context:
{context}

Question:
{query}
"""

    response = ollama.chat(
        model="llama3",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response["message"]["content"]