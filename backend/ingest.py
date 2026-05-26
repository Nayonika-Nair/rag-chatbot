from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter 
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma
import os

DATA_PATH = "data"
DB_PATH = "vectorstore"

documents = []

for file in os.listdir(DATA_PATH):

    if file.endswith(".pdf"):

        loader = PyPDFLoader(os.path.join(DATA_PATH, file))

        documents.extend(loader.load())

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50
)

docs = splitter.split_documents(documents)

embedding = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

vectordb = Chroma.from_documents(
    documents=docs,
    embedding=embedding,
    persist_directory=DB_PATH
)

vectordb.persist()

print("Documents embedded successfully.")