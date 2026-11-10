(function () {
  'use strict';

  const API_URL = 'https://jsonplaceholder.typicode.com/posts';
  const N_PER_FETCH = 10;
  const SCROLL_THRESHOLD = 200;
  const DEBOUNCE_DELAY = 300;

  const state = {
    posts: [],
    query: '',
    isLoading: false,
    hasMore: true,
    errorMessage: ''
  };

  const elements = {
    list: document.getElementById('posts'),
    search: document.getElementById('search'),
    empty: document.getElementById('empty'),
    loader: document.getElementById('loader'),
    error: document.getElementById('error'),
    errorText: document.getElementById('errorText'),
    retryBtn: document.getElementById('retryBtn'),
    end: document.getElementById('end')
  };

  async function fetchPosts(start, limit) {
    try {
      const response = await fetch(API_URL + '?_start=' + start + '&_limit=' + limit);
      if (!response.ok) {
        throw new Error('Сервер вернул ошибку ' + response.status + '. Попробуйте позже.');
      }
      const posts = await response.json();
      const totalHeader = response.headers.get('x-total-count');
      const total = totalHeader === null ? null : Number(totalHeader);
      return { posts, total };
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error('Не удалось загрузить посты. Проверьте подключение к интернету.');
      }
      throw error;
    }
  }

  function filterPosts(posts, query) {
    const normalized = query.trim().toLowerCase();
    if (normalized === '') return posts;
    return posts.filter((post) => post.title.toLowerCase().includes(normalized));
  }

  function createPostCard(post) {
    const card = document.createElement('article');
    card.className = 'card';

    const title = document.createElement('h2');
    title.className = 'card-title';
    title.textContent = post.title;

    const body = document.createElement('p');
    body.className = 'card-body';
    body.textContent = post.body;

    const author = document.createElement('div');
    author.className = 'card-author';
    author.textContent = 'Автор: ' + post.userId;

    card.append(title, body, author);
    return card;
  }

  function renderPosts() {
    const visible = filterPosts(state.posts, state.query);
    elements.list.replaceChildren(...visible.map(createPostCard));
    return visible.length;
  }

  function renderStatus(visibleCount) {
    const hasError = state.errorMessage !== '';
    elements.loader.hidden = !state.isLoading;
    elements.error.hidden = !hasError;
    elements.errorText.textContent = state.errorMessage;
    elements.end.hidden = state.hasMore || state.isLoading || hasError;
    elements.empty.hidden =
      visibleCount > 0 || state.isLoading || hasError || state.hasMore;
  }

  function render() {
    const visibleCount = renderPosts();
    renderStatus(visibleCount);
  }

  function isNearBottom() {
    const scrolled = window.scrollY + window.innerHeight;
    const total = document.documentElement.scrollHeight;
    return total - scrolled <= SCROLL_THRESHOLD;
  }

  async function loadNextPage() {
    if (state.isLoading || !state.hasMore || state.errorMessage !== '') return;

    state.isLoading = true;
    renderStatus(filterPosts(state.posts, state.query).length);

    try {
      const { posts, total } = await fetchPosts(state.posts.length, N_PER_FETCH);
      state.posts.push(...posts);
      const reachedEnd =
        posts.length < N_PER_FETCH ||
        (total !== null && state.posts.length >= total);
      state.hasMore = !reachedEnd;
    } catch (error) {
      state.errorMessage = error.message;
    } finally {
      state.isLoading = false;
    }

    render();
    maybeLoadMore();
  }

  function maybeLoadMore() {
    if (isNearBottom()) loadNextPage();
  }

  function debounce(callback, delay) {
    let timerId = null;
    return function (...args) {
      clearTimeout(timerId);
      timerId = setTimeout(() => callback(...args), delay);
    };
  }

  function applySearch(query) {
    state.query = query;
    render();
    maybeLoadMore();
  }

  function handleRetry() {
    state.errorMessage = '';
    renderStatus(filterPosts(state.posts, state.query).length);
    loadNextPage();
  }

  function init() {
    const debouncedSearch = debounce(applySearch, DEBOUNCE_DELAY);
    elements.search.addEventListener('input', (event) => {
      debouncedSearch(event.target.value);
    });
    elements.retryBtn.addEventListener('click', handleRetry);
    window.addEventListener('scroll', maybeLoadMore);
    window.addEventListener('resize', maybeLoadMore);
    render();
    loadNextPage();
  }

  init();
})();
