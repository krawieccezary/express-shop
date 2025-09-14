export default class ApiClient {
  static #BASE_URL = 'api';
  
  static get(url) {
    return fetch(`${ApiClient.#BASE_URL}/${url}`).then(response => response.json());
  }

  static post(url, data, csrfToken) {
    return fetch(`${ApiClient.#BASE_URL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Csrf-Token': csrfToken
      },
      body: JSON.stringify(data)
    }).then(response => response.json());
  }
}