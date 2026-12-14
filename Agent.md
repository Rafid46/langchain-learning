# LangChain AI Chat Agent

Architecture and configuration specification for the LangChain learning project chat agent.

## Overview
This agent interface serves as the primary workbench for testing, evaluating, and interacting with LangChain agents, tools, and chains.

## Core Capabilities
- **Model Provider Integration**: Support for Anthropic, OpenAI, and local Ollama models.
- **LCEL Chains**: Execution of LangChain Expression Language pipelines.
- **Memory Management**: Conversation summary memory and vector store history.
- **Tool Calling**: Native support for web search, Python interpreter, and custom tools.

## Architecture

```
User Input -> UI (ChatInterface) -> LangChain Runnable -> Agent Executor -> Tools -> Output Stream
```

## Agent Configuration
- **Default Model**: `claude-3-5-sonnet`
- **Temperature**: `0.2`
- **Streaming**: Enabled
- **Max Tokens**: `4096`
